import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zr9vd4-ii.css';
import '../../css/o/osbqm9lwn.css';
import '../../css/b/bccy9zroe.css';
import '../../css/k/k8pqx70sr.css';
import '../../css/m/mrxuz8zqn.css';
import '../../css/l/lhxjk6b9m.css';
import '../../css/h/h7lrikc7q.css';
import '../../css/g/ga3cs567p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="zr9vd4-ii"><path class="osbqm9lwn"/><path class="bccy9zroe"/><path class="k8pqx70sr"/><path class="mrxuz8zqn"/></g><path class="lhxjk6b9m"/><path class="h7lrikc7q"/><path class="ga3cs567p"/>`,
		"fallback": "pikaicons:threads-duo-solid",
	});
}

export default Component;
