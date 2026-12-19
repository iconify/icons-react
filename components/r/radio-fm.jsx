import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/aci_b03ha.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="aci_b03ha"/>`,
		"fallback": "qingicon:radio-fm",
	});
}

export default Component;
