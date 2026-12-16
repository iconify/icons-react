import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/k/kpvjwabuq.css';
import '../../css/z/z1zza4bth.css';
import '../../css/e/ecysn8b3v.css';
import '../../css/h/hgzlubcvl.css';
import '../../css/m/m947ddcnt.css';
import '../../css/v/v3bzhxbbh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="kpvjwabuq"/><path class="wm-shine z1zza4bth"/><path class="ecysn8b3v wm-k"/><path class="hgzlubcvl wm-a"/><path class="m947ddcnt wm-s"/><path class="v3bzhxbbh wm-deco"/></g>`,
		"fallback": "withicons-kawaii:battery-charging",
	});
}

export default Component;
