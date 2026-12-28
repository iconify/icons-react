import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/om6z7p6bj.css';
import '../../css/n/num6ydb5b.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="om6z7p6bj"/><path class="num6ydb5b"/>`,
		"fallback": "flag:ma-1x1",
	});
}

export default Component;
