import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/cfh2k6bnq.css';
import '../../css/y/y6eukxbxd.css';
import '../../css/y/yltbixb_u.css';
import '../../css/v/vmln8oign.css';
import '../../css/r/rt19ibc_w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="cfh2k6bnq"/><path class="y6eukxbxd"/><path class="yltbixb_u"/><path class="vmln8oign"/><path class="rt19ibc_w"/></g>`,
		"fallback": "kubai-line:grid-3x3",
	});
}

export default Component;
