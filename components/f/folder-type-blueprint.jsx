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
		"content": `<style>.dcn4qobec {
  stop-color: var(--svg-color--138fce, #138fce);
}

.fz4ucfqay {
  d: path("M9.9 12.58h20v.36h-20zm0 2.86h20v.35h-20zm0 2.85h20v.36h-20zm0 2.86h20v.36h-20zm0 2.86h20v.35h-20zm0 2.85h20v.36h-20z");
}

.s_e6o76-f {
  fill: var(--svg-color--fff, #fff);
  opacity: var(--svg-opacity--0-23, 0.23);
}

.spqw4hbhb {
  fill: var(--svg-color--557ebf, #557ebf);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 4.2h-8.2l1.1-2.1h7.1Z");
}

.tp4o_uq6c {
  stop-color: var(--svg-color--385eaa, #385eaa);
}

.u8nsubbcj {
  stop-color: var(--svg-color--3265af, #3265af);
}

.w3_nihb2d {
  d: path("M11 11h20v20H11z");
}

.zw7v44b0c {
  d: path("M12.58 9.9h.36v20h-.36zm2.86 0h.35v20h-.35zm2.85 0h.36v20h-.36zm2.86 0h.36v20h-.36zm2.86 0h.35v20h-.35zm2.85 0h.36v20h-.36z");
}
</style><defs><radialGradient id="SVGtNRmicgB" cx="19.64" cy="19.72" r="15.24" gradientUnits="userSpaceOnUse"><stop offset="0" class="dcn4qobec"/><stop offset=".86" class="tp4o_uq6c"/><stop offset=".93" class="u8nsubbcj"/></radialGradient></defs><path class="spqw4hbhb"/><path fill="url(#SVGtNRmicgB)" transform="translate(-1.1 -1.1)" class="w3_nihb2d"/><g class="s_e6o76-f"><path class="zw7v44b0c"/><path class="fz4ucfqay"/></g>`,
		"fallback": "vscode-icons:folder-type-blueprint",
	});
}

export default Component;
