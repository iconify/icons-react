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
		"content": `<style>.w9n_w5pmb {
  fill: currentColor;
  d: path("M6.64 2.512a.75.75 0 0 1 .605.655l1 9a.75.75 0 0 1-1.49.166L6.495 10h-2.71l-1.372 2.6a.75.75 0 1 1-1.326-.7L2.56 9.111a.75.75 0 0 1 .206-.392L5.837 2.9l.066-.104a.75.75 0 0 1 .737-.284m4.253 4.043c1.101-.452 2.34-.387 3.233.164c.455.281.833.699 1.02 1.244c.183.535.159 1.126-.063 1.727l-.867 2.783a.75.75 0 0 1-1.374.135A3.96 3.96 0 0 1 11.13 13h-.061a2.068 2.068 0 0 1-.222-4.122l2.908-.315a1 1 0 0 0-.027-.114a.87.87 0 0 0-.389-.454c-.43-.265-1.154-.348-1.875-.052a.751.751 0 0 1-.57-1.388m.114 3.814a.568.568 0 0 0 .06 1.13h.062c.956 0 1.807-.55 2.214-1.382zm-6.43-1.87h1.751l-.304-2.743z");
}
</style><path class="w9n_w5pmb"/>`,
		"fallback": "fluent:text-rich-16-filled",
	});
}

export default Component;
