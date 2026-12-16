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
		"content": `<style>.s8lx-8blq {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M19.728 42.078c-3.228 1.37-6.654.478-9.547-.824l1.08-5.193c1.58.623 3.151 1.498 4.856 1.028c1.371-.377 2.353-1.993 2.658-3.424l4.327-20.245c.546-2.556 1.172-4.936 2.874-6.979c2.929-3.514 7.995-3.173 12.348-1.237l-1.071 5.205c-1.527-.64-2.895-1.25-4.542-1.083c-1.31.133-2.505 1.588-2.808 2.967l-5.087 23.152c-.618 2.813-2.37 5.479-5.088 6.633");
}
</style><path class="s8lx-8blq"/>`,
		"fallback": "arcticons:snapmaker",
	});
}

export default Component;
