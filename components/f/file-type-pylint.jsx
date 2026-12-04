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
		"content": `<style>.aeznbgofd {
  opacity: var(--svg-opacity--0-74, 0.74);
}

.b-mqiubtw {
  d: path("M4.8 27.66h.1l.1.04l.07.03l.12.05l.15.06l.15.08l.16.1l.16.1l.16.13l.16.14l.15.15l.14.15l.13.17l.1.16l.1.16l.08.15l.06.14l.05.13l.03.1l.02.1v.1H7v.01v-.05l.02-.06l.02-.1l.03-.1l.05-.13l.06-.14l.07-.15l.1-.16l.1-.16l.14-.17l.13-.15l.15-.15l.16-.14l.16-.13l.17-.11l.16-.1l.15-.07l.14-.06l.13-.05l.1-.03l.1-.02h.1l-.04-.02h-.1l-.05-.03l-.1-.03l-.14-.05l-.14-.06l-.15-.08l-.16-.1l-.17-.1l-.16-.13l-.16-.14l-.15-.15l-.13-.15l-.13-.17l-.11-.16l-.1-.16l-.07-.15l-.06-.14l-.05-.13l-.03-.11l-.02-.09v-.12l-.02.06l-.01.06l-.02.09l-.03.1l-.05.14l-.06.14l-.08.15l-.1.16l-.1.16l-.13.17l-.14.15l-.15.15l-.16.14l-.16.13l-.16.1l-.16.1l-.15.08l-.15.06l-.12.05l-.1.03l-.1.02h-.1zh-.05z");
}

.guusi4cfj {
  d: path("M199.5 115.1v16.8c0 13-11.03 23.97-23.6 23.97h-37.8c-10.3 0-18.9 8.85-18.9 19.2v36c0 10.3 8.9 16.3 18.9 19.2c12 3.54 23.46 4.2 37.8.03c9.5-2.8 18.9-8.3 18.9-19.2v-14.4H157v-4.8h56.7c10.98-.02 15.07-7.7 18.9-19.2c3.9-11.8 3.8-23.2 0-38.4c-2.7-11-8-19.2-19-19.2zm-21.2 91.2a7.1 7.1 0 0 1 7.06 7.16a7.16 7.16 0 0 1-7.1 7.23c-3.9 0-7.1-3.24-7.1-7.23a7.1 7.1 0 0 1 7.1-7.2");
}

.o6ocu4p2t {
  stroke-width: var(--svg-stroke-width--0-02px, 0.02px);
  opacity: var(--svg-opacity--0-74, 0.74);
}

.oe9pdrcad {
  stop-color: var(--svg-color--ffe873, #ffe873);
}

.op7v3go9n {
  fill: var(--svg-color--d48c00, #d48c00);
  stroke: var(--svg-color--000, #000);
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--0-17px, 0.17px);
}

.p65kv2v4k {
  stop-color: var(--svg-color--306998, #306998);
}

.smkeq5bnj {
  stop-color: var(--svg-color--5a9fd4, #5a9fd4);
}

.tw1hveb0d {
  fill: none;
  opacity: var(--svg-opacity--0-74, 0.74);
}

.wnl8esb6h {
  stop-color: var(--svg-color--ffd43b, #ffd43b);
}
</style><defs><linearGradient id="SVGVIEKabUu" x1="235" x2="148" y1="232" y2="158" gradientUnits="userSpaceOnUse"><stop class="smkeq5bnj"/><stop offset="1" class="p65kv2v4k"/></linearGradient><linearGradient id="SVG8pfvebDN" x1="177" x2="146" y1="212" y2="168" href="#SVGVIEKabUu"><stop class="wnl8esb6h"/><stop offset="1" class="oe9pdrcad"/></linearGradient></defs><g transform="translate(-6.53 -8.5)scale(.14348)"><use fill="url(#SVGVIEKabUu)" href="#SVGRXNZVb3m" transform="rotate(180 157 153.5)"/><g fill="url(#SVG8pfvebDN)"><path id="SVGRXNZVb3m" class="guusi4cfj"/></g></g><g transform="scale(.99849)" class="op7v3go9n"><use href="#SVGfJBGOdrf" class="o6ocu4p2t"/><g class="aeznbgofd"><path id="SVGfJBGOdrf" class="b-mqiubtw"/><use x="4.5" href="#SVGfJBGOdrf"/><use x="9" href="#SVGfJBGOdrf"/><use x="13.5" href="#SVGfJBGOdrf"/></g><use x="18" href="#SVGfJBGOdrf" class="tw1hveb0d"/></g>`,
		"fallback": "vscode-icons:file-type-pylint",
	});
}

export default Component;
