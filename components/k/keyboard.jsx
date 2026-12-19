import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/ae1rpixpb.css';
import '../../css/f/fgvao7xzl.css';
import '../../css/b/bd6pzesht.css';
import '../../css/v/v1mu9safc.css';
import '../../css/z/zr2wsub6v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ae1rpixpb"/><path class="fgvao7xzl"/><path class="bd6pzesht"/><path class="v1mu9safc"/><path class="zr2wsub6v"/></g>`,
		"fallback": "fmicon:keyboard",
	});
}

export default Component;
