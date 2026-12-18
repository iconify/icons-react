import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/a-u691bzm.css';
import '../../css/i/iq2a2pb-c.css';
import '../../css/h/her0t3o9a.css';
import '../../css/q/q6ucmtmlh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="a-u691bzm"/><path class="iq2a2pb-c"/><path class="her0t3o9a"/><path class="q6ucmtmlh"/>`,
		"fallback": "pikaicons:troubleshoot-solid",
	});
}

export default Component;
