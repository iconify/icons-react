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
		"content": `<style>.cp67waczm {
  fill: var(--svg-color--2379bd, #2379bd);
  d: path("M12.77 23.1v-4.04h.1l3.3 1.92l.02.08v3.9z");
}

.fx__26b-w {
  fill: var(--svg-color--2f406a, #2f406a);
  d: path("M24.61 10.93v10.1l-8.57 5.06l-.1.1v3.7l.1.1l12.07-6.96V8.97L28 8.95l-3.4 1.9v.1");
}

.ge9xyxsut {
  fill: var(--svg-color--2379bd, #2379bd);
  d: path("m7.44 21.1l8.6 5V30L3.89 23V9h.12l3.4 1.95l.03.1z");
}

.jxegrpb9i {
  fill: var(--svg-color--03afef, #03afef);
  d: path("m16.14 17.06l-3.37 2l3.42 1.99l3.37-1.96z");
}

.p5av_jbvj {
  fill: var(--svg-color--03afef, #03afef);
  d: path("M7.44 11.07L3.89 9l12.12-7l12.1 6.97l-3.5 1.96l-8.6-4.9z");
}

.vl6szzbiw {
  fill: var(--svg-color--2f406a, #2f406a);
  d: path("m16.19 24.98l-.1-.1V21.1l.1-.05l.03-.09l3.24-1.9h.1V23z");
}
</style><defs><g id="SVGCXHapebe"><path class="vl6szzbiw"/><path class="cp67waczm"/><path class="jxegrpb9i"/></g></defs><path class="fx__26b-w"/><path class="ge9xyxsut"/><path class="p5av_jbvj"/><use x="-.3" y="-5.04" href="#SVGCXHapebe"/><use x="-4.49" y="-2.56" href="#SVGCXHapebe"/><use x="4.19" y="-2.47" href="#SVGCXHapebe"/><use href="#SVGCXHapebe"/><use x="-.3" y="-10.41" href="#SVGCXHapebe"/><use x="-4.49" y="-7.94" href="#SVGCXHapebe"/><use x="4.19" y="-7.84" href="#SVGCXHapebe"/><use y="-5.37" href="#SVGCXHapebe"/>`,
		"fallback": "vscode-icons:file-type-sequelize",
	});
}

export default Component;
