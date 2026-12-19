import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zggie-bju.css';
import '../../css/d/dn92mx0kl.css';
import '../../css/m/m83t_wbfg.css';
import '../../css/y/yltgegbrx.css';
import '../../css/l/l5kfq4lzw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zggie-bju"/><path class="dn92mx0kl"/><path class="m83t_wbfg"/><path class="yltgegbrx"/><path class="l5kfq4lzw"/></g>`,
		"fallback": "fmicon:receipt-discount",
	});
}

export default Component;
