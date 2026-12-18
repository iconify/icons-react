import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e7o30wbqp.css';
import '../../css/v/v494dkrbh.css';
import '../../css/s/s9h7b4byz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e7o30wbqp"/><path class="v494dkrbh"/><path class="s9h7b4byz"/>`,
		"fallback": "pikaicons:settings-01-contrast",
	});
}

export default Component;
