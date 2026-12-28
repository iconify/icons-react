import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dbwss0bxe.css';
import '../../css/m/mtrh8qv2q.css';
import '../../css/b/bqthwqb9q.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dbwss0bxe"/><path class="mtrh8qv2q"/><path class="bqthwqb9q"/>`,
		"fallback": "flag:ws-4x3",
	});
}

export default Component;
