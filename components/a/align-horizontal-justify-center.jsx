import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dqo91to9g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dqo91to9g"/>`,
		"fallback": "vadivam:align-horizontal-justify-center",
	});
}

export default Component;
