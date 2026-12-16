import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/s/stnrnkbtz.css';
import '../../css/b/bt--qczdz.css';
import '../../css/w/wrofe684b.css';
import '../../css/k/koac2gk9s.css';
import '../../css/k/kq_v28-nd.css';
import '../../css/r/rex736bro.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="stnrnkbtz"/><path class="bt--qczdz"/><path class="wm-shine wrofe684b"/><path class="koac2gk9s"/><path class="kq_v28-nd"/><path class="rex736bro"/></g>`,
		"fallback": "withicons-kawaii:plane",
	});
}

export default Component;
