import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/de2ulzp7y.css';
import '../../css/h/h964whx4n.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="de2ulzp7y"/><path class="h964whx4n"/>`,
		"fallback": "selfhst:kiosk-satellite-dark",
	});
}

export default Component;
