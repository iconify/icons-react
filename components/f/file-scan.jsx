import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/o/oucq3tiyy.css';
import '../../css/q/qs5rjdbcn.css';
import '../../css/l/l9lv5_bcf.css';
import '../../css/c/caxl_t04z.css';
import '../../css/h/hea7b6nfm.css';
import '../../css/g/gjmucwkqv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="oucq3tiyy"/><path class="qs5rjdbcn wm-shine"/><path class="l9lv5_bcf wm-k"/><path class="caxl_t04z wm-a"/><path class="hea7b6nfm"/><path class="gjmucwkqv"/></g>`,
		"fallback": "withicons-kawaii:file-scan",
	});
}

export default Component;
