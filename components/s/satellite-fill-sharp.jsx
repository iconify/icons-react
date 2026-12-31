import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.ako4diblt {
  fill: currentColor;
  d: path("M2.293 8.707a1 1 0 0 1 0-1.414l5-5a1 1 0 0 1 1.414 0l2.5 2.5a1 1 0 0 1 0 1.414L9.414 8l.836.836l1.043-1.043a1 1 0 0 1 1.414 0l3.5 3.5a1 1 0 0 1 0 1.414l-1.043 1.043l.836.836l1.793-1.793a1 1 0 0 1 1.414 0l2.5 2.5a1 1 0 0 1 0 1.414l-5 5a1 1 0 0 1-1.414 0l-2.5-2.5a1 1 0 0 1 0-1.414L14.586 16l-.836-.836l-1.043 1.043a1 1 0 0 1-1.414 0l-1.043-1.043l-1.043 1.043a.999.999 0 1 1-1.414-1.414l1.043-1.043l-1.043-1.043a1 1 0 0 1 0-1.414l1.043-1.043L8 9.414l-1.793 1.793a1 1 0 0 1-1.414 0ZM10 22a7.98 7.98 0 0 1-5.657-2.343a8 8 0 0 1-1.714-2.543A7.9 7.9 0 0 1 2 14a1 1 0 0 1 2 0a5.98 5.98 0 0 0 1.757 4.243A5.98 5.98 0 0 0 10 20a1 1 0 0 1 0 2");
}
</style><path class="ako4diblt"/>`,
		"fallback": "coolicons:satellite-fill-sharp",
	});
}

export default Component;
