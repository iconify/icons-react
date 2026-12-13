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
		"content": `<style>.ai5fambft {
  d: path("M13.62 15.86q.03-.54-.09-1.06q-.05-.25-.21-.46a.5.5 0 0 0-.4-.2a.6.6 0 0 0-.42.23q-.15.2-.2.46q-.13.5-.1 1.06c0 .1-.07.1-.08 0a4 4 0 0 1 .06-1.1q.05-.3.23-.52a1 1 0 0 1 .23-.19a.6.6 0 0 1 .81.17q.1.1.14.26q.05.13.08.27q.05.3.05.55v.6c0 .07-.07.06-.07-.05z");
}

.e1ychthkh {
  fill: var(--svg-color--d0f5f5, #d0f5f5);
  d: path("M21.5 12.12H8.92l2.59-1.57h11.83z");
}

.en3xlybvy {
  fill: var(--svg-color--249e7c, #249e7c);
  d: path("M9.1 6.52h.2v4.4h-.2zM10.63 8h.2v1.57h-.2zm12.2-2.2H23v3.46h-.2V5.8zm-1.6 2.43h.2V10h-.2z");
}

.gequvnfrd {
  fill: var(--svg-color--c2f5f5, #c2f5f5);
  d: path("m22.9 18.7l-.2.2c-1 1-2.3 1.7-3.7 1.9c-1.4.4-1.4.7-2.7.9s-1.6-.5-1.6-1v-.1c.2.2.5.5 1.3.4q1 0 1.8-.4c1 0 2-.2 2.9-.7a7 7 0 0 0 2.2-1.2m-14-1.1v1.1a.7.7 0 0 0 .1 1a14 14 0 0 1 2 .9a3.4 3.4 0 0 0 2.9 0c-.1.7-.6 1-1.8 1c-1.34-.18-1.13-.7-2.26-.97s-2.1-.5-2.23-1.63a1.5 1.5 0 0 1 1.25-1.43z");
  opacity: var(--svg-opacity--0-35, 0.35);
}

.goay0zstr {
  fill: var(--svg-color--ddf5f5, #ddf5f5);
  d: path("M22 17.3s0-.83.7-.64a1.55 1.55 0 0 1 0 2.26c-1 1-2.3 1.7-3.7 1.9c-1.4.33-1.35.7-2.7.84s-1.6-.5-1.6-1s.5-1.2 1.7-1.2s1.1.5 2.3.3a8 8 0 0 0 2.93-1.16c.4-.3.8-.8.3-1.3m-13.07.27A1.5 1.5 0 0 0 7.61 19c.1 1.13 1.1 1.37 2.23 1.63s.9.8 2.3.9s1.9-.47 1.75-1.27s-1.5-.76-3-.77a2.3 2.3 0 0 1-2-.7v-1.2z");
}

.ji_ocjbik {
  fill: var(--svg-color--733335, #733335);
  d: path("M14.24 16.58q-.04.98.21 1.93a.94.94 0 0 1 1.68 0q.3-.92.32-1.9a1.75 1.75 0 0 1-2.21-.03");
}

.qyjq1ofjn {
  d: path("M12.77 18.37c1.07 0 .67 2.73.65 3.6s.16 1.66.18 2.24s.31 2.3-1 2.29s-.5-3.37-.5-4.07c0 0-.4-4.1.7-4.1");
}

.r55sgsl6t {
  fill: var(--svg-color--9deeee, #9deeee);
  d: path("M21.7 19.2s2.1-2.2 1.3-.5c-.2.5-.8 1-1.5 1.3v-.8zm-.2.9a21 21 0 0 1-4.5 1.6l-.2-1l4.7-1.5zm-10.1.6l1 .9c-.54.1-1.14 0-1.66-.27q-.9-.4-1.85-.6v-1h.1zm1.3-2.3q-.2.9-.2 1.8a.8.8 0 0 0 1 .8v.5l-1.1.6a18 18 0 0 1-.1 2.3a2.4 2.4 0 0 0 .3 2.1c-1.3 0-.5-3.4-.5-4c0-.1-.4-4 .6-4.1m3.7 0h.1q-.2.9-.2 1.8a.8.8 0 0 0 .8.9v.5l-.8.5q0 1.2-.2 2.3a2.4 2.4 0 0 0 .3 2.1c-1.1-.1-.9-1.7-.8-2.3c0-.6.2-1.4.15-2.2s-.4-3.6.65-3.6");
  opacity: var(--svg-opacity--0-35, 0.35);
}

.swrtm6bqh {
  cx: 16px;
  cy: 16px;
  r: 14px;
  fill: var(--svg-color--2dcc9f, #2dcc9f);
}

.totv484gc {
  fill: var(--svg-color--c8eeee, #c8eeee);
  d: path("m23.35 19.54l-1.83 3.87V12.12l1.83-1.6z");
}

.vib0_lbnf {
  fill: var(--svg-color--94b3ca, #94b3ca);
}

.x0h3tyk4e {
  fill: var(--svg-color--cdeeee, #cdeeee);
}

.xlbvdbdtp {
  fill: var(--svg-color--ff8aff, #ff8aff);
  d: path("M15.3 18a.9.9 0 0 0-.84.54a.9.9 0 0 0 .83.75a1.1 1.1 0 0 0 .86-.8a1 1 0 0 0-.8-.5");
}

.zicfz6hnj {
  fill: var(--svg-color--azure, azure);
  d: path("M8.89 12.12h12.63v11.34H8.89z");
}
</style><circle class="swrtm6bqh"/><path class="totv484gc"/><path class="zicfz6hnj"/><g class="vib0_lbnf"><path id="SVGKqnrde6v" class="ai5fambft"/><use href="#SVGKqnrde6v" transform="matrix(-.9998 -.0206 .0006 .992 30.5 .36)"/></g><path class="xlbvdbdtp"/><path class="ji_ocjbik"/><g class="x0h3tyk4e"><path id="SVGZGFOMbEp" class="qyjq1ofjn"/><use href="#SVGZGFOMbEp" transform="matrix(-1 0 0 1 29.17 0)"/></g><path class="r55sgsl6t"/><path class="en3xlybvy"/><path class="goay0zstr"/><path class="gequvnfrd"/><path class="e1ychthkh"/>`,
		"fallback": "vscode-icons:file-type-sss",
	});
}

export default Component;
