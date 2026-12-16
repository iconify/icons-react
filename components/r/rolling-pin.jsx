import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/p/ppias5f-m.css';
import '../../css/a/aeh275b0i.css';
import '../../css/h/h9e0yyevg.css';
import '../../css/y/yxzqtxbyb.css';
import '../../css/b/bzbyjpbxe.css';
import '../../css/w/wu8ad0bnc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="ppias5f-m"/><path class="aeh275b0i"/><path class="h9e0yyevg wm-shine"/><path class="yxzqtxbyb"/><path class="bzbyjpbxe"/><path class="wu8ad0bnc"/></g>`,
		"fallback": "withicons-kawaii:rolling-pin",
	});
}

export default Component;
