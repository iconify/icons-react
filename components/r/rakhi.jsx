import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xnua-lujq.css';
import '../../css/v/vye5r2uhf.css';
import '../../css/c/cerp886bk.css';
import '../../css/d/dw5j3db_c.css';
import '../../css/t/tflaytkpi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wm-k xnua-lujq"/><path class="vye5r2uhf wm-k"/><path class="cerp886bk wm-k"/><path class="dw5j3db_c wm-s"/><path class="tflaytkpi wm-s"/>`,
		"fallback": "withicons-bauhaus:rakhi",
	});
}

export default Component;
