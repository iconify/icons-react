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
		"content": `<style>.n9q39dbyh {
  fill: currentColor;
  d: path("M9.687 2.803c.417-.244.91-.33 1.384-.239l.814.155l.223.056a2 2 0 0 1 1.18.997c1.02 2.003 1.792 3.638 2.084 5.028c.302 1.432.105 2.652-.829 3.761c-.578.687-1.562.553-2.078-.032a160 160 0 0 1-1.348-1.553a1.5 1.5 0 0 0-1.141-.525H6.028c-.438 0-.855.192-1.141.525c-.463.54-.936 1.086-1.349 1.554c-.516.584-1.498.719-2.077.032C.527 11.453.33 10.233.631 8.801c.293-1.39 1.063-3.025 2.086-5.029c.28-.548.8-.936 1.403-1.052l.814-.155l.178-.025c.419-.041.84.05 1.205.263c.166.097.354.148.545.148h2.276c.192 0 .382-.051.549-.148M8 5.2a.75.75 0 1 0 0 1.5a.75.75 0 0 0 0-1.5");
}
</style><path class="n9q39dbyh"/>`,
		"fallback": "fluent:xbox-controller-16-filled",
	});
}

export default Component;
