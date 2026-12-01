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
		"content": `<style>.ybvl19ybf {
  fill: var(--svg-color--484848, #484848);
  fill-rule: evenodd;
  d: path("M16 2.12A13.84 13.84 0 1 1 2.16 15.97A13.84 13.84 0 0 1 16 2.12M13.34 22.2A1.48 1.48 0 1 1 12.3 24a1.5 1.5 0 0 1 1.04-1.8m7.98-15.56a.54.54 0 0 1 .38.66a.5.5 0 0 1-.65.37l-.5-.13a44 44 0 0 0-.36 7.01c-2.11 1.82-5.75 7.28-5.75 7.28l1.91-7.13a1 1 0 0 0 .89-.64a.9.9 0 1 0-1.73-.45a1 1 0 0 0 .44.98l-1.9 7.13a67 67 0 0 0-1.34-9.16a34 34 0 0 0 3.2-6.26l-.5-.14a.5.5 0 0 1-.38-.64a.53.53 0 0 1 .66-.43l5.63 1.51Z");
}
</style><path class="ybvl19ybf"/>`,
		"fallback": "vscode-icons:file-type-light-dhall",
	});
}

export default Component;
