import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/y6lraxwog.css';
import '../../css/i/ixngpbbvm.css';
import '../../css/l/lxqdbpbzn.css';
import '../../css/s/smb-jnhdg.css';
import '../../css/b/b-sowbcnx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="y6lraxwog"/><path class="ixngpbbvm"/><path class="lxqdbpbzn"/><path class="smb-jnhdg"/><path class="b-sowbcnx"/></g>`,
		"fallback": "kubai-line:audio-lines",
	});
}

export default Component;
