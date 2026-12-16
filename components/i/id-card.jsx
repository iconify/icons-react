import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/o/ok2g69b1z.css';
import '../../css/l/l71j435fl.css';
import '../../css/r/rtl5ibcbd.css';
import '../../css/s/sm-zzqouf.css';
import '../../css/v/v0wlkyb7l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="ok2g69b1z"/><path class="l71j435fl"/><path class="rtl5ibcbd wm-shine"/><path class="sm-zzqouf wm-k"/><path class="v0wlkyb7l wm-a"/></g>`,
		"fallback": "withicons-kawaii:id-card",
	});
}

export default Component;
