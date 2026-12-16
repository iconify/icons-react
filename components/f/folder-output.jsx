import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/m7b3m4blq.css';
import '../../css/t/tpe61zbnm.css';
import '../../css/i/i7jq6qbvv.css';
import '../../css/t/ts6p87bai.css';
import '../../css/v/vpoq6kb_s.css';
import '../../css/t/tufmpqmmg.css';
import '../../css/c/com8bcb_e.css';
import '../../css/g/g8f48db7k.css';
import '../../css/q/qm3v4lqbm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGI8bxVbDn" x1="1.5" x2="22.5" y1="4" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0" class="m7b3m4blq"/><stop offset=".28" class="tpe61zbnm"/><stop offset=".5" class="m7b3m4blq"/><stop offset=".78" class="i7jq6qbvv"/><stop offset="1" class="m7b3m4blq"/></linearGradient></defs><path class="ts6p87bai wm-k"/><path fill="url(#SVGI8bxVbDn)" class="vpoq6kb_s wm-a"/><path class="tufmpqmmg wm-shine"/><path class="com8bcb_e wm-shine"/><path class="g8f48db7k wm-shine"/><path class="qm3v4lqbm wm-shine"/></g>`,
		"fallback": "withicons-lunar:folder-output",
	});
}

export default Component;
