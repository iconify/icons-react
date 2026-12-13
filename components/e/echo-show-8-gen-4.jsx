import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/o24pysb0b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="o24pysb0b"/>`,
		"fallback": "cbi:echo-show-8-gen-4",
	});
}

export default Component;
