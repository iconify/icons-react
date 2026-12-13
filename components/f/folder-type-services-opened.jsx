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
		"content": `<style>.a16vb7bpj {
  stop-color: var(--svg-color--404f5c, #404f5c);
  stop-opacity: 0.84;
}

.a9tnkcczi {
  fill: var(--svg-color--7bbedb, #7bbedb);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.d81kw5bhn {
  fill: var(--svg-color--a9a9a9, #a9a9a9);
  d: path("M21.58 26.62A6.73 6.73 0 1 0 14.73 20a6.7 6.7 0 0 0 6.85 6.6m-.2-12.4a5.7 5.7 0 1 1-5.6 5.8a5.7 5.7 0 0 1 5.6-5.8");
}

.eryb60bam {
  cx: 9.26px;
  cy: 9.26px;
  r: 4.3px;
  fill: none;
  stroke: var(--svg-color--a9a9a9, #a9a9a9);
  stroke-width: var(--svg-stroke-width--0-72px, 0.72px);
}

.if4itl3ut {
  stop-color: var(--svg-color--8e9e9e, #8e9e9e);
  stop-opacity: 0.74;
}

.jg2edqb4v {
  fill: var(--svg-color--a9a9a9, #a9a9a9);
  d: path("M9.3 11.34A2.08 2.08 0 1 0 7.2 9.3a2.1 2.1 0 0 0 2.1 2.04M9.24 7.5A1.76 1.76 0 1 1 7.5 9.3a1.73 1.73 0 0 1 1.74-1.8");
}

.lwp9ns4ot {
  fill: var(--svg-color--silver, silver);
  d: path("m7.2 4.67l-2.4 2.4l-1.2-2.4l1.2-1.2zm3.84-.12h-3.4l.85-2.54h1.7zm2.8 2.64l-2.4-2.4l2.4-1.2l1.2 1.2zm.13 3.84v-3.4l2.54.85v1.7zm-2.63 2.8l2.4-2.4l1.2 2.4l-1.2 1.2zm-3.85.13h3.4l-.84 2.55h-1.7zm-2.8-2.62l2.4 2.4l-2.4 1.2l-1.2-1.2zm-.14-3.87v3.4L2 10.02v-1.7z");
}

.m_dbxubgq {
  fill: var(--svg-color--7bbedb, #7bbedb);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21zm0 18.7H6.6V11.8h20.8zm0-14.5h-8.2l1.1-2.1h7.1z");
}

.n0770bqrt {
  fill: var(--svg-color--silver, silver);
  d: path("m25.43 15l-2.27-1.24l1.47-1.57l1.36.76zm2.18 3.16l-1.33-2.23l2.04-.62l.8 1.33zm.3 3.8v-2.6l2.07.49l.02 1.56zm-1.6 3.48l1.25-2.28l1.56 1.46l-.75 1.36zm-3.15 2.17l2.23-1.33l.63 2.03l-1.34.8zm-3.8.3l2.6-.04l-.49 2.1l-1.57.02zm-3.47-1.62l2.26 1.26l-1.45 1.58l-1.36-.76zm-2.18-3.13l1.34 2.22l-2.06.63l-.8-1.33zm-.32-3.81l.04 2.6l-2.07-.49l-.04-1.55zm1.63-3.47l-1.25 2.27l-1.57-1.46l.76-1.36zm3.15-2.17l-2.23 1.33l-.63-2.05l1.34-.8zm3.8-.32l-2.6.04l.49-2.08l1.56-.03z");
}

.ncshklbst {
  fill: var(--svg-color--silver, silver);
  d: path("M20.54 13.16a7.5 7.5 0 1 1-5.27 2.3a7.5 7.5 0 0 1 5.27-2.29m-2.7 7.6a2.81 2.81 0 1 0 .8-2.05a2.7 2.7 0 0 0-.8 2");
}

.o1z9uid_k {
  fill: var(--svg-color--a9a9a9, #a9a9a9);
  d: path("M20.7 23.76a3.1 3.1 0 1 0-3.15-3.06a3.1 3.1 0 0 0 3.16 3.07m-.1-5.73a2.63 2.63 0 1 1-2.58 2.66a2.63 2.63 0 0 1 2.6-2.66");
}

.piiit_b5s {
  fill: var(--svg-color--silver, silver);
  d: path("M4.23 9.26A5.04 5.04 0 1 1 5.7 12.8a5 5 0 0 1-1.46-3.55m5.02 1.9a1.9 1.9 0 1 0-1.33-.56a2 2 0 0 0 1.3.6");
}

.u-g7kcrga {
  stop-color: var(--svg-color--bedcdc, #bedcdc);
}

.vcfxmooda {
  d: path("M20.75 25.86a5.2 5.2 0 1 0-5.29-5.12a5.2 5.2 0 0 0 5.3 5.1m-.1-8a2.84 2.84 0 1 1-2.84 2.86a2.8 2.8 0 0 1 2.8-2.9");
}

.w36f8meda {
  d: path("M9.33 12.88a3.62 3.62 0 1 0-3.7-3.56a3.6 3.6 0 0 0 3.7 3.56m-.1-5.7a2.08 2.08 0 1 1-2.03 2.1a2.1 2.1 0 0 1 2-2.1");
}
</style><path class="m_dbxubgq"/><path class="a9tnkcczi"/><g transform="translate(8.57 8.57)scale(.71429)"><defs><radialGradient id="SVGAz41Tcwd" cx="6.6" cy="14.6" r="4" gradientTransform="matrix(-.19724 1.318 1.4113 .21057 1.28 8.91)" href="#SVGhXL96bAb"/><radialGradient id="SVGhXL96bAb" cx="20.4" cy="6.3" r="2.7" gradientTransform="matrix(-.19724 1.318 1.4113 .21057 4.43 -18.92)" gradientUnits="userSpaceOnUse"><stop class="u-g7kcrga"/><stop offset=".5" class="if4itl3ut"/><stop offset="1" class="a16vb7bpj"/></radialGradient></defs><path class="lwp9ns4ot"/><path class="piiit_b5s"/><circle class="eryb60bam"/><path fill="url(#SVGhXL96bAb)" class="w36f8meda"/><path class="jg2edqb4v"/><path class="n0770bqrt"/><path class="ncshklbst"/><path class="d81kw5bhn"/><path fill="url(#SVGAz41Tcwd)" class="vcfxmooda"/><path class="o1z9uid_k"/></g>`,
		"fallback": "vscode-icons:folder-type-services-opened",
	});
}

export default Component;
