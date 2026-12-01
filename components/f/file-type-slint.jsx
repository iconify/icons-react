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
		"content": `<style>.cg01babel {
  fill: var(--svg-color--2379f4, #2379f4);
  stroke-width: var(--svg-stroke-width--0-963px, 0.963px);
}

.n23oboq4d {
  d: path("M22.303 2.267L6.167 13.101s-.728.404-.728 1.045c0 .85.92 1.128.92 1.128l8.878 3.402c.318.119.755-.217.345-.642l-2.938-2.858s-.819-.778-.819-1.288c0-.512.503-.963.503-.963L23.016 2.921c.387-.355-.126-1.002-.712-.654z");
}

.pmrz68b4e {
  d: path("m9.269 29.732l16.137-10.834s.728-.402.728-1.043c0-.852-.92-1.127-.92-1.127l-8.878-3.404c-.318-.122-.755.215-.345.643l2.938 2.85s.817.778.817 1.287c0 .51-.5.963-.5.963L8.55 29.077c-.38.356.135 1.001.719.655");
}
</style><g class="cg01babel"><path class="pmrz68b4e"/><path class="n23oboq4d"/></g>`,
		"fallback": "vscode-icons:file-type-slint",
	});
}

export default Component;
