import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qux-yqidw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qux-yqidw"/>`,
		"fallback": "qingicon:clickhouse",
	});
}

export default Component;
