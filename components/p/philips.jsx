import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wjdxyzboa.css';
import '../../css/j/jd6vx1b_a.css';

const viewBox = {"width":786.276,"height":1001};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wjdxyzboa"/><path class="jd6vx1b_a"/>`,
		"fallback": "thesvg-color:philips",
	});
}

export default Component;
