import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/wfdcuobns.css';
import '../../css/q/qms34jb2k.css';
import '../../css/y/yjakzacxf.css';
import '../../css/i/i4jq41b_k.css';
import '../../css/x/xsj0inj8p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="wfdcuobns"/><path class="qms34jb2k"/><path class="yjakzacxf"/><path class="i4jq41b_k"/><path class="xsj0inj8p"/></g>`,
		"fallback": "lucide-extended:house-crack-ground-duotone",
	});
}

export default Component;
