import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gldckns9n.css';
import '../../css/z/za13u6bkc.css';
import '../../css/l/lnjquwdbw.css';
import '../../css/f/fsns7cr2f.css';
import '../../css/z/zchqyrbqb.css';
import '../../css/k/kicie6n6f.css';
import '../../css/y/yjdzeu7rd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gldckns9n wm-shadow"/><path class="za13u6bkc"/><path class="lnjquwdbw"/><path class="fsns7cr2f"/><path class="zchqyrbqb"/><path class="kicie6n6f wm-shine"/><path class="yjdzeu7rd"/>`,
		"fallback": "withicons-plush:arrow-big-left",
	});
}

export default Component;
