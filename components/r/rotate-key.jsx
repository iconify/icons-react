import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hg3lv7bvw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hg3lv7bvw"/>`,
		"fallback": "tabler:rotate-key",
	});
}

export default Component;
