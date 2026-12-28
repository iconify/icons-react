import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gbib12-jk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gbib12-jk"/>`,
		"fallback": "vadivam:align-vertical-justify-end",
	});
}

export default Component;
