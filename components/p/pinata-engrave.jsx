import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/d/dw98tqbva.css';
import '../../css/l/l3xdw5bjb.css';
import '../../css/r/r94_47bki.css';
import '../../css/p/p4l7j-4sm.css';
import '../../css/s/s3qzejbji.css';
import '../../css/k/koinmfk9a.css';
import '../../css/l/lqp5vjwcv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="dw98tqbva wm-k"/><path class="l3xdw5bjb wm-a"/><path class="r94_47bki wm-shadow"/><path class="p4l7j-4sm wm-k"/><path class="s3qzejbji wm-k"/><path class="koinmfk9a wm-a"/><path class="lqp5vjwcv wm-k"/></g>`,
		"fallback": "withicons:pinata-engrave",
	});
}

export default Component;
