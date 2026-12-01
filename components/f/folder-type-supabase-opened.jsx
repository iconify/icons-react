import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.dkd-0gk2d {
  stop-color: var(--svg-color--3ecf8e, #3ecf8e);
}

.gmwdac9ty {
  d: path("M23.4 30.8a.85.85 0 0 1-1.19.15a1 1 0 0 1-.33-.66l-.19-11.69h7.9a1.7 1.7 0 0 1 1.34 2.76z");
}

.k_ecdib0r {
  fill: var(--svg-color--7bdbac, #7bdbac);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.k05n1gbkm {
  stop-opacity: 0;
}

.m5e919b2h {
  fill: var(--svg-color--3ecf8e, #3ecf8e);
  d: path("M18.28 10.27a.86.86 0 0 1 1.21-.13q.31.26.32.65l.07 11.68h-7.8a1.7 1.7 0 0 1-1.69-1.71q0-.59.36-1.04z");
}

.occr_8njq {
  d: path("M23.4 30.8a.85.85 0 0 1-1.19.15a1 1 0 0 1-.33-.66l-.19-11.69h7.9a1.7 1.7 0 0 1 1.34 2.76z");
  opacity: var(--svg-opacity--0-2, 0.2);
}

.plar6ocfx {
  fill: var(--svg-color--7bdbac, #7bdbac);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.s3gcf8blj {
  fill: var(--svg-color--191919, #191919);
  d: path("M18.95 9.95q.3 0 .54.19q.31.26.32.65l.04 6.08h-.07l.09 5.6h-7.79a1.7 1.7 0 0 1-1.69-1.71q0-.59.36-1.04l7.53-9.45a1 1 0 0 1 .67-.32m8.74 6.92c.93 0 1.69.75 1.7 1.69v.01v-.01a1.7 1.7 0 0 0-1.7-1.69h-7.84zm-7.84 0l.03 5.6l-.09-5.6zm9.54 1.7c0 .38-.13.76-.37 1.06l-7.53 9.44a.84.84 0 0 1-1.19.15a1 1 0 0 1-.33-.66l-.1-6.09l.1 6.09q0 .4.33.66a.84.84 0 0 0 1.19-.15l7.53-9.44q.36-.46.37-1.06M18.96 9.45c-.41 0-.8.19-1.06.51l-7.53 9.45a2.21 2.21 0 0 0 1.72 3.56h7.3l.09 5.6c0 .41.2.79.52 1.04q.37.28.83.29c.42 0 .81-.19 1.06-.52l7.53-9.44q.47-.6.48-1.37h-.5h.5h-.5l.5-.01a2.2 2.2 0 0 0-2.2-2.19v1c.66 0 1.19.54 1.2 1.19h.5h-.49q0 .42-.26.75l-7.53 9.44a.4.4 0 0 1-.28.14a.3.3 0 0 1-.21-.07a.4.4 0 0 1-.13-.27l-.09-5.58v-.5l-.03-5.1h7.33v-1h-7.34l-.03-5.58c0-.41-.19-.79-.51-1.04q-.37-.3-.85-.3Zm10.44 9.62");
}

.vmjwiuq4d {
  stop-color: var(--svg-color--249361, #249361);
}
</style><defs><linearGradient id="SVGd3ecb2qr" x1="271.86" x2="312.05" y1="-100.81" y2="-117.67" gradientTransform="matrix(.17 0 0 -.17 -26.49 5.17)" gradientUnits="userSpaceOnUse"><stop offset="0" class="vmjwiuq4d"/><stop offset="1" class="dkd-0gk2d"/></linearGradient><linearGradient id="SVG1bwBccTK" x1="273.69" x2="292.01" y1="-59.27" y2="-93.77" gradientTransform="matrix(.17 0 0 -.17 -26.49 5.17)" gradientUnits="userSpaceOnUse"><stop offset="0"/><stop offset="1" class="k05n1gbkm"/></linearGradient></defs><path class="plar6ocfx"/><path class="k_ecdib0r"/><path class="s3gcf8blj"/><path fill="url(#SVGd3ecb2qr)" transform="translate(-1.91 -1.73)" class="gmwdac9ty"/><path fill="url(#SVG1bwBccTK)" transform="translate(-1.91 -1.73)" class="occr_8njq"/><path class="m5e919b2h"/>`,
		"fallback": "vscode-icons:folder-type-supabase-opened",
	});
}

export default Component;
