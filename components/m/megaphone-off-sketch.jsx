import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/q/qv_9ledfk.css';
import '../../css/o/ofob4kb8v.css';
import '../../css/b/b6ru7fbxi.css';
import '../../css/g/gzeh_v1oc.css';
import '../../css/z/zld0jac3e.css';
import '../../css/h/hj9civlrk.css';
import '../../css/r/r9r414rws.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="qv_9ledfk"/><path class="ofob4kb8v wm-k"/><path class="b6ru7fbxi wm-a"/><path class="gzeh_v1oc wm-s"/><path class="wm-k zld0jac3e"/><path class="hj9civlrk wm-a"/><path class="r9r414rws wm-s"/></g>`,
		"fallback": "withicons:megaphone-off-sketch",
	});
}

export default Component;
