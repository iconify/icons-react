import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wusjn4bla.css';

const viewBox = {"width":300,"height":171};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wusjn4bla"/>`,
		"fallback": "thesvg-color:ally-bank-light",
	});
}

export default Component;
