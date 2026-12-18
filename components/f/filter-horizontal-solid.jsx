import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fgcxdtbbp.css';
import '../../css/i/i61kclfsq.css';
import '../../css/m/mqjut-bqd.css';
import '../../css/o/obw-yub7h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fgcxdtbbp"/><path class="i61kclfsq"/><path class="mqjut-bqd"/><path class="obw-yub7h"/>`,
		"fallback": "pikaicons:filter-horizontal-solid",
	});
}

export default Component;
