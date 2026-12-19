import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/ml5m_cckp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ml5m_cckp"/>`,
		"fallback": "qingicon:boolean-crop",
	});
}

export default Component;
