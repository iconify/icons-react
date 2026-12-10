import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.sml9ldbdl {
  fill: currentColor;
  d: path("M11.5 2A2.5 2.5 0 0 1 14 4.5v8a2.5 2.5 0 0 1-2.5 2.5h-5A2.5 2.5 0 0 1 4 12.5v-8A2.5 2.5 0 0 1 6.5 2zM6.132 13.952q.177.046.368.048h5a1.5 1.5 0 0 0 1.5-1.5v-8c0-.228-.052-.443-.143-.636zM6.5 3A1.5 1.5 0 0 0 5 4.5v8c0 .337.112.647.3.898l6.784-10.175a.5.5 0 0 1 .062-.076A1.5 1.5 0 0 0 11.5 3zm2-3a4.48 4.48 0 0 1 2.827 1H6.5A3.5 3.5 0 0 0 3 4.5v7.827A4.48 4.48 0 0 1 2 9.5v-5A4.5 4.5 0 0 1 6.5 0z");
}
</style><path class="sml9ldbdl"/>`,
		"fallback": "fluent:rectangle-portrait-slash-multiple-16-regular",
	});
}

export default Component;
