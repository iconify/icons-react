import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xi6c7_cyq.css';
import '../../css/v/vo7lxzbjn.css';
import '../../css/n/nxmpddcvs.css';

const viewBox = {"width":484.98,"height":452.5};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xi6c7_cyq"/><path class="vo7lxzbjn"/><path class="nxmpddcvs"/>`,
		"fallback": "thesvg-color:together-ai-light",
	});
}

export default Component;
