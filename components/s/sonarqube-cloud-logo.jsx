import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mq93-xbhs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mq93-xbhs"/>`,
		"fallback": "kineticons:sonarqube-cloud-logo",
	});
}

export default Component;
