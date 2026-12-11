'use client';

import { useRef, useState, type FormEvent } from 'react';
import { company, contact, pillars } from '@/content/site';
import { Arrow } from '@/components/ui/common';
import styles from './contact.module.css';

export function ContactForm() {
  const [state, setState] = useState<'idle' | 'invalid' | 'preparing' | 'draft' | 'manual'>('idle');
  const [draft, setDraft] = useState('');
  const [copyStatus, setCopyStatus] = useState('');
  const copyField = useRef<HTMLTextAreaElement>(null);

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const read = (key: string) => String(fields.get(key) ?? '').trim();
    const subject = 'Yêu cầu hợp tác với GOVIETNAMEZE';
    const body = [
      `Họ và tên: ${read('fullName')}`,
      `Doanh nghiệp hoặc tổ chức: ${read('organization')}`,
      `Email: ${read('email')}`,
      `Số điện thoại: ${read('phone')}`,
      `Dịch vụ quan tâm: ${read('service')}`,
      '',
      read('message'),
    ].join('\r\n');
    const prefix = `mailto:${company.email}?subject=${encodeURIComponent(subject)}`;
    const link = `${prefix}&body=${encodeURIComponent(body)}`;

    setDraft(body);
    setCopyStatus('');
    setState('preparing');

    window.requestAnimationFrame(() => {
      try {
        const fullDraftFits = link.length <= 2000;
        window.location.href = fullDraftFits ? link : prefix;
        setState(fullDraftFits ? 'draft' : 'manual');
      } catch {
        setState('manual');
      }
    });
  }

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(draft);
      setCopyStatus('Đã sao chép nội dung yêu cầu.');
    } catch {
      copyField.current?.focus();
      copyField.current?.select();
      setCopyStatus('Hãy sao chép nội dung đã chọn.');
    }
  }

  return (
    <form className={styles.form} aria-labelledby="contact-form-title" action={`mailto:${company.email}`} method="post"
      encType="text/plain" onSubmit={prepare} onInvalid={() => setState('invalid')} onChange={() => {
        setState('idle');
        setCopyStatus('');
      }}>
      <h3 id="contact-form-title">{contact.cta}</h3>
      <div className={styles.fields}>
        <label>Họ và tên <span aria-hidden="true">*</span><input name="fullName" autoComplete="name" required pattern=".*\S.*" maxLength={100} /></label>
        <label>Doanh nghiệp hoặc tổ chức <span aria-hidden="true">*</span><input name="organization" autoComplete="organization" required pattern=".*\S.*" maxLength={140} /></label>
        <label>Email <span aria-hidden="true">*</span><input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
        <label>Số điện thoại<input name="phone" type="tel" autoComplete="tel" maxLength={40} /></label>
        <label className={styles.wide}>Dịch vụ quan tâm <span aria-hidden="true">*</span>
          <select name="service" required defaultValue="">
            <option value="" disabled>Chọn dịch vụ</option>
            {pillars.map((pillar) => (
              <optgroup key={pillar.id} label={pillar.title}>
                <option value={pillar.title}>{pillar.title} (tư vấn chung)</option>
                {pillar.services.map((service) => <option key={service.id} value={service.title}>{service.title}</option>)}
              </optgroup>
            ))}
            <option>Nhiều lĩnh vực</option>
            <option>Khác</option>
          </select>
        </label>
        <label className={styles.wide}>Nội dung yêu cầu hợp tác <span aria-hidden="true">*</span>
          <textarea name="message" required rows={4} maxLength={3000} onChange={(event) => {
            const field = event.currentTarget;
            field.setCustomValidity(field.value && !field.value.trim() ? 'Vui lòng nhập nội dung yêu cầu.' : '');
          }} />
        </label>
      </div>
      <p id="contact-form-note" className={styles.note}>{contact.formNote}</p>
      <button type="submit" className="button button-yellow" aria-describedby="contact-form-note" disabled={state === 'preparing'}>
        {state === 'preparing' ? 'Đang chuẩn bị…' : contact.formCta} <Arrow />
      </button>
      <p className={styles.handoff}>Biểu mẫu mở ứng dụng email để bạn gửi yêu cầu.</p>
      <p className={styles.status} role="status">
        {state === 'invalid' && 'Vui lòng kiểm tra các trường bắt buộc.'}
        {state === 'draft' && 'Bạn có thể gửi từ ứng dụng email hoặc sao chép nội dung bên dưới.'}
        {state === 'manual' && `Sao chép nội dung bên dưới và gửi đến ${company.email}.`}
        {copyStatus && ` ${copyStatus}`}
      </p>
      {(state === 'draft' || state === 'manual') && (
        <div className={styles.copyBox}>
          <label>Nội dung email<textarea ref={copyField} readOnly value={draft} rows={4} /></label>
          <button type="button" className="button button-outline" onClick={copyDraft}>Sao chép nội dung</button>
        </div>
      )}
    </form>
  );
}
