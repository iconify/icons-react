import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/q1gvnkeuc.css';
import '../../css/v/vdcnohbxs.css';
import '../../css/z/zvigwjora.css';
import '../../css/v/vz4q-ybic.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="q1gvnkeuc"/><path class="vdcnohbxs"/><path class="zvigwjora"/><path class="vz4q-ybic"/></g>`,
		"fallback": "fmicon:user-edit-twotone",
	});
}

export default Component;
