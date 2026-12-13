import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/st41tsbne.css';
import '../../css/s/sg-i840am.css';
import '../../css/s/sbelrwylu.css';
import '../../css/a/ao7celbox.css';
import '../../css/y/yii735b7a.css';
import '../../css/p/plluwgcoc.css';
import '../../css/y/yt44kzblp.css';
import '../../css/j/jote71caf.css';
import '../../css/b/bvfy2acwx.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="st41tsbne"/><path class="sg-i840am"/><path class="sbelrwylu"/><path class="ao7celbox"/><path class="yii735b7a"/><path class="plluwgcoc"/><path class="yt44kzblp"/><path class="jote71caf"/><path class="bvfy2acwx"/>`,
		"fallback": "devicon:xarray-wordmark",
	});
}

export default Component;
