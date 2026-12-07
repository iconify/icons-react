import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dv-uk5lik.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dv-uk5lik"/>`,
		"fallback": "reicon:openai",
	});
}

export default Component;
