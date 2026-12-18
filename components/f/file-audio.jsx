import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mfhh1yp7i.css';
import '../../css/x/xor8l5kob.css';
import '../../css/p/pkyn_64bw.css';
import '../../css/o/oif_32k1x.css';
import '../../css/t/t8edpw4gd.css';
import '../../css/u/ur5623oxi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mfhh1yp7i"/><path class="xor8l5kob"/><path class="pkyn_64bw"/><path class="oif_32k1x"/><path class="t8edpw4gd"/><path class="ur5623oxi"/></g>`,
		"fallback": "biskit:file-audio",
	});
}

export default Component;
