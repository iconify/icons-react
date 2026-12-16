import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l5pfpbb4v.css';
import '../../css/s/s0weksm2q.css';
import '../../css/t/tbg0g9b9q.css';
import '../../css/q/qxybpubsg.css';
import '../../css/s/ssu89wa1b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="l5pfpbb4v wm-k"/><path class="s0weksm2q wm-k"/><path class="tbg0g9b9q wm-k"/><path class="qxybpubsg wm-a"/><path class="ssu89wa1b wm-a"/>`,
		"fallback": "withicons-bauhaus:dental-chair",
	});
}

export default Component;
