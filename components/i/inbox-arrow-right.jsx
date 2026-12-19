import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/v7x7gqlsw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="v7x7gqlsw"/>`,
		"fallback": "qingicon:inbox-arrow-right",
	});
}

export default Component;
