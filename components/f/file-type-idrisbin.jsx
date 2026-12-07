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
		"content": `<style>.fc9fa-nbt {
  fill: var(--svg-color--8a0819, #8a0819);
  d: path("M11.68 2c19.1 12.4-4.2 12.7.8 27.1l3 .9c-8.3-11.2 18.4-17-3.8-28");
}

.lvnr4nxew {
  fill: var(--svg-color--8a0819, #8a0819);
}

.p61tnfb0k {
  d: path("m4.63-1.09l.02.1c.04.16.1.2.33.23s.27.06.27.21s-.05.19-.22.24q-.3.11-.3.34h-.1L4.6 0v-.16l-.01-.16v-.16l-.04-.16l-.02-.16l-.04-.16v-.1z");
}

.raztg46vq {
  fill: var(--svg-color--8a0819, #8a0819);
  d: path("M10.48 6.2c3.6 1.1 4.5 2 5.8 5.2c-.3-4-1.9-5.6-5.8-5.2m-5 6.2c2.3.7 5 1.3 6 5.7c.4-5.5-2.2-5.8-6-5.7m1.6-3.6c3.5.7 5.7 1.7 7 6.2c.3-5.8-2.9-6.4-7-6.2");
}

.zma2syszh {
  d: path("m-.05-1.47l-.12-3.25h.5l.16.03h.2l.13.04l.16.03l.16.04l.2.04l.1.05l.17.05l.16.06l.15.06l.15.1l.15.05l.14.08l.14.08l.1.1l.17.1l.14.1l.1.1l.15.1l.12.11l.1.1l.13.14l.1.1l.1.15l.1.1l.1.17l.1.14l.08.14l.08.14l-2.9 1.54A1.7 1.7 0 0 0 0-1.47zm2.27-.39c.6-.35.74-.52.62-.77a3.5 3.5 0 0 0-1.83-1.14c-.44-.05-.5.08-.48.96l.02.74l.28.14q.23.1.45.26c.24.19.33.17.94-.19");
}
</style><path class="raztg46vq"/><path class="fc9fa-nbt"/><g transform="translate(21.24 24.68)" class="lvnr4nxew"><path id="SVGb26GM0iE" class="zma2syszh"/><use href="#SVGb26GM0iE" transform="rotate(60)"/><use href="#SVGb26GM0iE" transform="rotate(120)"/><use href="#SVGb26GM0iE" transform="rotate(180)"/><use href="#SVGb26GM0iE" transform="rotate(240)"/><use href="#SVGb26GM0iE" transform="rotate(300)"/><g id="SVGtSkqFctu"><g id="SVGllBwkbFn"><g id="SVGpJK6ObCV"><path id="SVGZZYtVcTk" class="p61tnfb0k"/><use href="#SVGZZYtVcTk" transform="rotate(12.41)"/></g><use href="#SVGpJK6ObCV" transform="rotate(24.83)"/></g><use href="#SVGllBwkbFn" transform="rotate(49.66)"/></g><use href="#SVGtSkqFctu" transform="rotate(99.31)"/><use href="#SVGtSkqFctu" transform="rotate(198.62)"/><use href="#SVGllBwkbFn" transform="rotate(297.93)"/><use href="#SVGZZYtVcTk" transform="rotate(347.59)"/></g>`,
		"fallback": "vscode-icons:file-type-idrisbin",
	});
}

export default Component;
