import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.cpk0fnbgt {
  cx: 24px;
  cy: 24px;
  r: 21.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.zg2_7b2ko {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M7.318 37.563c2.125-1.079 2.3-1.977 3.101-3.547c.937-1.836 1.94-3.441 2.845-4.555c1.045-1.287 1.189-1.516 1.713-2.73a16.5 16.5 0 0 1 1.051-1.995l.573-.883l-.74-.727c-.984-.967-1.802-2.062-1.955-2.62c-.157-.569.028-.886.766-1.313c.747-.431 1.281-.555 3.277-.76c.972-.1 2.027-.283 2.36-.41c.33-.125 1.318-.663 2.195-1.194c2.532-1.535 2.746-1.615 4.264-1.582q1.281.028 2.044-.432c1.593-.963 3.88-2.7 6.89-5.233c.578-.486 1.134-.867 1.236-.847c.426.082 1.208 2 1.327 3.255c.072.76-.075 1.513-.527 2.69c-.123.322-.18.628-.126.682c.13.129.572-.425.572-.714c0-.37.245-.412.578-.1c.241.227.45.292.936.292c.531 0 .663.05.87.326c.352.469.435 1.748.165 2.559c-.262.788-1.053 1.698-1.772 2.035c-.642.303-1.944 1.573-2.553 2.493c-.233.352-.67 1.087-.971 1.632a27 27 0 0 1-1.123 1.83c-.622.909-1.155 2.176-1.669 3.97c-.302 1.054-.327 1.328-.34 3.679c-.015 2.84-.162 3.536-.93 4.41c-.872.994-1.743 3.177-1.816 4.553c-.047.869-.18 1.716-.37 2.343");
}
</style><path class="zg2_7b2ko"/><circle class="cpk0fnbgt"/>`,
		"fallback": "arcticons:librewolf",
	});
}

export default Component;
