import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/x/xc8veqs8y.css';
import '../../css/m/mg5yccbcx.css';
import '../../css/g/gg6lb3n4l.css';
import '../../css/o/oxvv-nrnd.css';
import '../../css/i/i5hwph47c.css';
import '../../css/h/hnda3fbzn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="xc8veqs8y"/><path class="mg5yccbcx"/><path class="gg6lb3n4l wm-shine"/><path class="oxvv-nrnd wm-k"/><path class="i5hwph47c wm-a"/><path class="hnda3fbzn wm-deco"/></g>`,
		"fallback": "withicons-kawaii:calendar-cog",
	});
}

export default Component;
