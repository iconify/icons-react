import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fmvyxvblz.css';
import '../../css/d/de1sl_bwm.css';
import '../../css/n/n_6l91pyd.css';
import '../../css/x/xa3wt6bpx.css';
import '../../css/d/dmozppbkw.css';
import '../../css/v/vwtx3hmws.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fmvyxvblz wm-k"/><path class="de1sl_bwm wm-k"/><path class="n_6l91pyd wm-k"/><path class="wm-k xa3wt6bpx"/><path class="dmozppbkw wm-a"/><path class="vwtx3hmws wm-a"/>`,
		"fallback": "withicons-bauhaus:red-lantern",
	});
}

export default Component;
