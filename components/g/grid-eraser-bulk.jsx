import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yppyfd1zk.css';
import '../../css/j/jz82dubgy.css';
import '../../css/r/r-k297bva.css';
import '../../css/m/mi0o35b5a.css';
import '../../css/q/qho3o-bbw.css';
import '../../css/j/jth48pbly.css';
import '../../css/a/ab2lz4b7p.css';
import '../../css/g/glebxbbcl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="yppyfd1zk"/><path class="jz82dubgy"/><path class="r-k297bva"/><path class="mi0o35b5a"/><path class="qho3o-bbw"/><path class="jth48pbly"/><path class="ab2lz4b7p"/><path class="glebxbbcl"/></g>`,
		"fallback": "fmicon:grid-eraser-bulk",
	});
}

export default Component;
