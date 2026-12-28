import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d4vlqgo6m.css';
import '../../css/m/mazv81bdt.css';
import '../../css/h/hgbp8lbqj.css';
import '../../css/y/yxzi1rbfz.css';
import '../../css/t/ts9917nkq.css';
import '../../css/n/nbtikjb_e.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="d4vlqgo6m"/><path class="mazv81bdt"/><g class="hgbp8lbqj"><path class="yxzi1rbfz"/><path class="ts9917nkq"/><path class="nbtikjb_e"/></g>`,
		"fallback": "flag:nf-1x1",
	});
}

export default Component;
