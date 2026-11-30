import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jcs_hn9tf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jcs_hn9tf"/>`,
		"fallback": "kineticons:nextdns-logo",
	});
}

export default Component;
