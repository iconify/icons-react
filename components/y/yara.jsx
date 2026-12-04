import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yu5m9lvki.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yu5m9lvki"/>`,
		"fallback": "thesvg-color:yara",
	});
}

export default Component;
